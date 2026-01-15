using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using MancingStrike.API.Models;

namespace MancingStrike.API.Services
{
    public class PdfService
    {
        public byte[] GenerateReceipt(Order order)
        {
            QuestPDF.Settings.License = LicenseType.Community;

            var document = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Size(PageSizes.A4);
                    page.Margin(2, Unit.Centimetre);
                    page.PageColor(Colors.White);
                    page.DefaultTextStyle(x => x.FontSize(10));

                    page.Header()
                        .BorderBottom(2)
                        .BorderColor(Colors.Blue.Medium)
                        .PaddingBottom(10)
                        .Column(column =>
                        {
                            column.Item().Text("🎣 MANCING STRIKE")
                                .FontSize(20)
                                .Bold()
                                .FontColor(Colors.Blue.Darken1);

                            column.Item().Text("Toko Alat Pancing Terpercaya")
                                .FontSize(9)
                                .FontColor(Colors.Grey.Darken1);
                        });

                    page.Content()
                        .PaddingVertical(15)
                        .Column(column =>
                        {
                            // Title
                            column.Item().PaddingBottom(15).AlignCenter().Text("KUITANSI PEMBELIAN")
                                .FontSize(16)
                                .Bold()
                                .FontColor(Colors.Grey.Darken2);

                            // Order Info & Date
                            column.Item().PaddingBottom(10).Row(row =>
                            {
                                row.RelativeItem().Column(col =>
                                {
                                    col.Item().Text(text =>
                                    {
                                        text.Span("No. Order: ").Bold().FontSize(9);
                                        text.Span(order.Id ?? "N/A").FontSize(9);
                                    });
                                    col.Item().Text(text =>
                                    {
                                        text.Span("Status: ").Bold().FontSize(9);
                                        text.Span(GetStatusText(order.Status)).FontSize(9);
                                    });
                                });

                                row.RelativeItem().AlignRight().Column(col =>
                                {
                                    col.Item().Text($"Tanggal: {order.CreatedAt.AddHours(7):dd/MM/yyyy}").FontSize(9);
                                    col.Item().Text($"Waktu: {order.CreatedAt.AddHours(7):HH:mm} WIB").FontSize(9);
                                });
                            });

                            // Divider
                            column.Item().PaddingBottom(10).LineHorizontal(1).LineColor(Colors.Grey.Lighten1);

                            // Customer Info
                            column.Item().PaddingBottom(10).Column(col =>
                            {
                                col.Item().Text("INFORMASI PELANGGAN").Bold().FontSize(10);
                                col.Item().PaddingTop(5).Text($"Nama: {order.CustomerName}").FontSize(9);
                                col.Item().Text($"Email: {order.CustomerEmail}").FontSize(9);
                                col.Item().PaddingTop(3).Text("Alamat Pengiriman:").Bold().FontSize(9);
                                col.Item().Text(order.ShippingAddress).FontSize(9).LineHeight(1.3f);
                            });

                            // Divider
                            column.Item().PaddingBottom(10).LineHorizontal(1).LineColor(Colors.Grey.Lighten1);

                            // Items Table
                            column.Item().PaddingBottom(10).Table(table =>
                            {
                                table.ColumnsDefinition(columns =>
                                {
                                    columns.ConstantColumn(25);  // No
                                    columns.RelativeColumn(4);   // Product Name
                                    columns.RelativeColumn(1);   // Qty
                                    columns.RelativeColumn(2);   // Price
                                    columns.RelativeColumn(2);   // Subtotal
                                });

                                // Header
                                table.Header(header =>
                                {
                                    header.Cell().BorderBottom(1).Padding(5).Text("No").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).Padding(5).Text("Nama Produk").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).Padding(5).AlignCenter().Text("Qty").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).Padding(5).AlignRight().Text("Harga").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).Padding(5).AlignRight().Text("Subtotal").FontSize(9).Bold();
                                });

                                // Items
                                int no = 1;
                                foreach (var item in order.Items)
                                {
                                    table.Cell().Padding(5).Text(no.ToString()).FontSize(9);
                                    table.Cell().Padding(5).Text(item.ProductName).FontSize(9);
                                    table.Cell().Padding(5).AlignCenter().Text(item.Quantity.ToString()).FontSize(9);
                                    table.Cell().Padding(5).AlignRight().Text($"Rp {item.Price:N0}").FontSize(9);
                                    table.Cell().Padding(5).AlignRight().Text($"Rp {(item.Price * item.Quantity):N0}").FontSize(9);

                                    no++;
                                }
                            });

                            // Divider
                            column.Item().LineHorizontal(1).LineColor(Colors.Grey.Lighten1);

                            // Total
                            column.Item().PaddingTop(10).AlignRight().Row(row =>
                            {
                                row.AutoItem().PaddingRight(20).Text("TOTAL PEMBAYARAN:").Bold().FontSize(11);
                                row.AutoItem().Text($"Rp {order.TotalPrice:N0}").Bold().FontSize(14).FontColor(Colors.Blue.Darken1);
                            });

                            // Footer Note
                            column.Item().PaddingTop(20).AlignCenter().Text("Terima kasih telah berbelanja di Mancing Strike!")
                                .FontSize(9)
                                .Italic()
                                .FontColor(Colors.Grey.Darken1);
                        });

                    page.Footer()
                        .AlignCenter()
                        .Text(text =>
                        {
                            text.Span("Halaman ");
                            text.CurrentPageNumber();
                            text.Span(" dari ");
                            text.TotalPages();
                            text.DefaultTextStyle(TextStyle.Default.FontSize(8).FontColor(Colors.Grey.Medium));
                        });
                });
            });

            return document.GeneratePdf();
        }

        public byte[] GenerateSalesReport(List<Order> orders, DateTime startDate, DateTime endDate)
        {
            QuestPDF.Settings.License = LicenseType.Community;

            var document = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Size(PageSizes.A4.Landscape());
                    page.Margin(1.5f, Unit.Centimetre);
                    page.PageColor(Colors.White);
                    page.DefaultTextStyle(x => x.FontSize(9));

                    page.Header()
                        .BorderBottom(2)
                        .BorderColor(Colors.Blue.Medium)
                        .PaddingBottom(10)
                        .Column(column =>
                        {
                            column.Item().Text("🎣 MANCING STRIKE - LAPORAN PENJUALAN")
                                .FontSize(18)
                                .Bold()
                                .FontColor(Colors.Blue.Darken1);

                            column.Item().PaddingTop(3).Text($"Periode: {startDate:dd/MM/yyyy} - {endDate:dd/MM/yyyy}")
                                .FontSize(10)
                                .FontColor(Colors.Grey.Darken1);

                            column.Item().Text($"Dicetak: {DateTime.UtcNow.AddHours(7):dd/MM/yyyy HH:mm} WIB")
                                .FontSize(8)
                                .FontColor(Colors.Grey.Medium);
                        });

                    page.Content()
                        .PaddingVertical(12)
                        .Column(column =>
                        {
                            // Summary Statistics
                            // Summary Statistics

                            var totalRevenue = orders.Where(o => o.Status != "cancelled").Sum(o => o.TotalPrice);
                            var totalOrders = orders.Count;
                            var completedOrders = orders.Count(o => o.Status == "completed");
                            var cancelledOrders = orders.Count(o => o.Status == "cancelled");

                            column.Item().PaddingBottom(20).Row(row =>
                            {
                                row.RelativeItem().Column(col =>
                                {
                                    col.Item().Text("Total Pendapatan").FontSize(10).FontColor(Colors.Grey.Darken2);
                                    col.Item().Text($"Rp {totalRevenue:N0}").FontSize(16).Bold().FontColor(Colors.Black);
                                });

                                row.RelativeItem().Column(col =>
                                {
                                    col.Item().Text("Total Pesanan").FontSize(10).FontColor(Colors.Grey.Darken2);
                                    col.Item().Text(totalOrders.ToString()).FontSize(16).Bold().FontColor(Colors.Black);
                                });

                                row.RelativeItem().Column(col =>
                                {
                                    col.Item().Text("Pesanan Selesai").FontSize(10).FontColor(Colors.Grey.Darken2);
                                    col.Item().Text(completedOrders.ToString()).FontSize(16).Bold().FontColor(Colors.Green.Darken2);
                                });

                                row.RelativeItem().Column(col =>
                                {
                                    col.Item().Text("Dibatalkan").FontSize(10).FontColor(Colors.Grey.Darken2);
                                    col.Item().Text(cancelledOrders.ToString()).FontSize(16).Bold().FontColor(Colors.Red.Darken2);
                                });
                            });

                            // Orders Table
                            column.Item().Table(table =>
                            {
                                table.ColumnsDefinition(columns =>
                                {
                                    columns.ConstantColumn(30);   // No
                                    columns.ConstantColumn(80);   // Order ID
                                    columns.ConstantColumn(90);   // Tanggal
                                    columns.RelativeColumn(3);    // Customer
                                    columns.RelativeColumn(4);    // Items
                                    columns.ConstantColumn(100);  // Status
                                    columns.ConstantColumn(90);   // Total
                                });

                                // Header
                                table.Header(header =>
                                {
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).Text("No").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).Text("Order ID").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).Text("Tanggal").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).Text("Customer").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).Text("Items").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).Text("Status").FontSize(9).Bold();
                                    header.Cell().BorderBottom(1).BorderColor(Colors.Black).Padding(6).AlignRight().Text("Total").FontSize(9).Bold();
                                });

                                // Rows
                                int no = 1;
                                foreach (var order in orders.OrderByDescending(o => o.CreatedAt))
                                {
                                    var bgColor = no % 2 == 0 ? Colors.Grey.Lighten5 : Colors.White;

                                    table.Cell().Background(bgColor).Padding(6).Text(no.ToString()).FontSize(9);
                                    table.Cell().Background(bgColor).Padding(6).Text(order.Id?.Substring(0, Math.Min(8, order.Id.Length)).ToUpper() ?? "-").FontSize(9);
                                    table.Cell().Background(bgColor).Padding(6).Text(order.CreatedAt.AddHours(7).ToString("dd/MM/yyyy")).FontSize(9);
                                    table.Cell().Background(bgColor).Padding(6).Text(order.CustomerName).FontSize(9);

                                    // Format items
                                    var itemsText = string.Join(", ", order.Items.Select(i => $"{i.ProductName} ({i.Quantity})"));
                                    table.Cell().Background(bgColor).Padding(6).Text(itemsText).FontSize(9).FontColor(Colors.Grey.Darken3);

                                    var statusText = GetStatusText(order.Status);
                                    var statusColor = statusText == "Selesai" ? Colors.Green.Darken2 : 
                                                      statusText == "Dibatalkan" ? Colors.Red.Darken2 : Colors.Black;

                                    table.Cell().Background(bgColor).Padding(6).Text(statusText).FontSize(9).FontColor(statusColor);
                                    table.Cell().Background(bgColor).Padding(6).AlignRight().Text($"Rp {order.TotalPrice:N0}").FontSize(9);

                                    no++;
                                }
                            });
                        });

                    page.Footer()
                        .AlignCenter()
                        .Text(text =>
                        {
                            text.Span("Halaman ");
                            text.CurrentPageNumber();
                            text.Span(" dari ");
                            text.TotalPages();
                            text.DefaultTextStyle(TextStyle.Default.FontSize(8).FontColor(Colors.Grey.Medium));
                        });
                });
            });

            return document.GeneratePdf();
        }

        private string GetStatusText(string status)
        {
            return status switch
            {
                "pending" => "Menunggu Konfirmasi",
                "packing" => "Sedang Dikemas",
                "shipped" => "Dalam Pengiriman",
                "completed" => "Selesai",
                "cancelled" => "Dibatalkan",
                _ => status
            };
        }
    }
}

