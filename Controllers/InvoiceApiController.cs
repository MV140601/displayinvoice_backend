using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class InvoiceApiController : ControllerBase
{
    private readonly AppDbContext _context;
    public InvoiceApiController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Invoice>>> GetInvoice()
    {
        var invoices = await _context.Invoices.ToListAsync();
        if (invoices == null || !invoices.Any()) return NotFound();
        return Ok(invoices);
    }
}