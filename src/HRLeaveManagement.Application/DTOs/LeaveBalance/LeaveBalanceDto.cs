namespace HRLeaveManagement.Application.DTOs.LeaveBalance;

public class LeaveBalanceDto
{
    public int EmployeeId { get; set; }
    public string EmployeeName { get; set; } = string.Empty;

    public int LeaveTypeId { get; set; }
    public string LeaveTypeName { get; set; } = string.Empty;

    public decimal Balance { get; set; }
}