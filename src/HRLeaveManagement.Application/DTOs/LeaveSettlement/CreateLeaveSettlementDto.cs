namespace HRLeaveManagement.Application.DTOs.LeaveSettlement;

public class CreateLeaveSettlementDto
{
    public int EmployeeId { get; set; }
    public int LeaveTypeId { get; set; }
    public decimal Adjustment { get; set; }
    public string Remarks { get; set; } = string.Empty;
}