namespace HRLeaveManagement.Domain.Entities;

public class LeaveType
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal DefaultBalance { get; set; }
    public bool IsAccrued { get; set; }
    public decimal AccrualRate { get; set; }

    public ICollection<LeaveBalance> LeaveBalances { get; set; } = [];
    public ICollection<LeaveRequest> LeaveRequests { get; set; } = [];
    public ICollection<LeaveSettlement> LeaveSettlements { get; set; } = [];
}
