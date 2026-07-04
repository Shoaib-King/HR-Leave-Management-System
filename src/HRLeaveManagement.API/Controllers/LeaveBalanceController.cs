using HRLeaveManagement.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace HRLeaveManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaveBalanceController : ControllerBase
{
    private readonly ILeaveBalanceService _leaveBalanceService;

    public LeaveBalanceController(ILeaveBalanceService leaveBalanceService)
    {
        _leaveBalanceService = leaveBalanceService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _leaveBalanceService.GetAllAsync();
        return Ok(result);
    }

    [HttpGet("employee/{employeeId}")]
    public async Task<IActionResult> GetByEmployeeId(int employeeId)
    {
        var result = await _leaveBalanceService.GetByEmployeeAsync(employeeId);
        return Ok(result);
    }
}
