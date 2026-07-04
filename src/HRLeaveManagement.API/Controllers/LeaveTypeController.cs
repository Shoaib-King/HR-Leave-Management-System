using HRLeaveManagement.Application.DTOs.LeaveType;
using HRLeaveManagement.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace HRLeaveManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaveTypeController : ControllerBase
{
    private readonly ILeaveTypeService _leaveTypeService;

    public LeaveTypeController(ILeaveTypeService leaveTypeService)
    {
        _leaveTypeService = leaveTypeService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _leaveTypeService.GetAllAsync();
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await _leaveTypeService.GetByIdAsync(id);

        if (result == null)
            return NotFound();

        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateLeaveTypeDto dto)
    {
        var result = await _leaveTypeService.CreateAsync(dto);

        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    [HttpPut]
    public async Task<IActionResult> Update(UpdateLeaveTypeDto dto)
    {
        var result = await _leaveTypeService.UpdateAsync(dto);

        if (result == null)
            return NotFound();

        return Ok(result);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _leaveTypeService.DeleteAsync(id);

        if (!deleted)
            return NotFound();

        return NoContent();
    }
}