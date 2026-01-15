using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using MongoDB.Driver;
using MancingStrike.API.Models;
using MancingStrike.API.Services;

namespace MancingStrike.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "admin")]
    public class AdminController : ControllerBase
    {
        private readonly MongoDBService _mongoService;
        private readonly PdfService _pdfService;

        public AdminController(MongoDBService mongoService, PdfService pdfService)
        {
            _mongoService = mongoService;
            _pdfService = pdfService;
        }

        [HttpGet("orders")]
        public async Task<IActionResult> GetAllOrders([FromQuery] string? status)
        {
            var filter = string.IsNullOrEmpty(status)
                ? Builders<Order>.Filter.Empty
                : Builders<Order>.Filter.Eq(o => o.Status, status);

            var orders = await _mongoService.Orders.Find(filter).SortByDescending(o => o.CreatedAt).ToListAsync();
            return Ok(orders);
        }

        [HttpPut("orders/{id}/status")]
        public async Task<IActionResult> UpdateOrderStatus(string id, [FromBody] UpdateStatusDto dto)
        {
            var update = Builders<Order>.Update.Set(o => o.Status, dto.Status);
            var result = await _mongoService.Orders.UpdateOneAsync(o => o.Id == id, update);

            if (result.MatchedCount == 0)
                return NotFound(new { message = "Pesanan tidak ditemukan" });

            return Ok(new { message = "Status pesanan berhasil diupdate" });
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetStatistics()
        {
            var totalProducts = await _mongoService.Products.CountDocumentsAsync(Builders<Product>.Filter.Empty);
            var totalOrders = await _mongoService.Orders.CountDocumentsAsync(Builders<Order>.Filter.Empty);
            var pendingOrders = await _mongoService.Orders.CountDocumentsAsync(o => o.Status == "pending");
            var completedOrders = await _mongoService.Orders.CountDocumentsAsync(o => o.Status == "completed");

            var orders = await _mongoService.Orders.Find(Builders<Order>.Filter.Empty).ToListAsync();
            var totalRevenue = orders.Where(o => o.Status == "completed").Sum(o => o.TotalPrice);

            return Ok(new
            {
                totalProducts,
                totalOrders,
                pendingOrders,
                completedOrders,
                totalRevenue
            });
        }

        [HttpGet("customers")]
        public async Task<IActionResult> GetCustomers()
        {
            var customers = await _mongoService.Users.Find(u => u.Role == "customer").ToListAsync();
            return Ok(customers.Select(u => new { u.Id, u.Name, u.Email, u.CreatedAt }));
        }

        [HttpPost("reports/sales")]
        public async Task<IActionResult> GenerateSalesReport([FromBody] SalesReportDto dto)
        {
            try
            {
                // Parse tanggal
                if (!DateTime.TryParse(dto.StartDate, out var startDate) ||
                    !DateTime.TryParse(dto.EndDate, out var endDate))
                {
                    return BadRequest(new { message = "Format tanggal tidak valid" });
                }

                // Convert to UTC (karena database menyimpan dalam UTC)
                // Kurangi 7 jam untuk konversi dari WIB ke UTC
                startDate = startDate.Date.AddHours(-7);
                endDate = endDate.Date.AddDays(1).AddHours(-7).AddSeconds(-1);

                // Filter orders berdasarkan tanggal
                var filter = Builders<Order>.Filter.And(
                    Builders<Order>.Filter.Gte(o => o.CreatedAt, startDate),
                    Builders<Order>.Filter.Lte(o => o.CreatedAt, endDate)
                );

                var orders = await _mongoService.Orders.Find(filter).ToListAsync();

                if (orders.Count == 0)
                {
                    return NotFound(new { message = "Tidak ada data penjualan pada periode tersebut" });
                }

                // Generate PDF (kirim tanggal asli untuk display)
                var displayStartDate = DateTime.Parse(dto.StartDate);
                var displayEndDate = DateTime.Parse(dto.EndDate);
                var pdfBytes = _pdfService.GenerateSalesReport(orders, displayStartDate, displayEndDate);

                // Return PDF file
                var fileName = $"Laporan-Penjualan-{displayStartDate:yyyyMMdd}-{displayEndDate:yyyyMMdd}.pdf";
                return File(pdfBytes, "application/pdf", fileName);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Terjadi kesalahan saat generate laporan", error = ex.Message });
            }
        }
    }

    public class UpdateStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }

    public class SalesReportDto
    {
        public string StartDate { get; set; } = string.Empty;
        public string EndDate { get; set; } = string.Empty;
    }
}