using HRLeaveManagement.Application.DTOs.LeaveSettlement;
using HRLeaveManagement.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace HRLeaveManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaveSettlementController : ControllerBase
{
    private readonly ILeaveSettlementService _leaveSettlementService;

    public LeaveSettlementController(ILeaveSettlementService leaveSettlementService)
    {
        _leaveSettlementService = leaveSettlementService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _leaveSettlementService.GetAllAsync();
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateLeaveSettlementDto dto)
    {
        try
        {
            var result = await _leaveSettlementService.CreateAsync(dto);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(ex.Message);
        }
    }
}
