using HRLeaveManagement.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace HRLeaveManagement.Infrastructure.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Employee> Employees => Set<Employee>();
    public DbSet<LeaveType> LeaveTypes => Set<LeaveType>();
    public DbSet<LeaveBalance> LeaveBalances => Set<LeaveBalance>();
    public DbSet<LeaveRequest> LeaveRequests => Set<LeaveRequest>();
    public DbSet<LeaveSettlement> LeaveSettlements => Set<LeaveSettlement>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Employee>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
            entity.Property(e => e.Email).IsRequired().HasMaxLength(150);
            entity.Property(e => e.HireDate).IsRequired();
        });

        modelBuilder.Entity<LeaveType>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(50);
            entity.Property(e => e.DefaultBalance).HasPrecision(5, 2);
            entity.Property(e => e.AccrualRate).HasPrecision(5, 2);
        });

        modelBuilder.Entity<LeaveBalance>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Balance).HasPrecision(5, 2);

            entity.HasOne(e => e.Employee)
                .WithMany(e => e.LeaveBalances)
                .HasForeignKey(e => e.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(e => e.LeaveType)
                .WithMany(e => e.LeaveBalances)
                .HasForeignKey(e => e.LeaveTypeId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<LeaveRequest>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.DaysRequested).HasPrecision(5, 2);
            entity.Property(e => e.Reason).IsRequired().HasMaxLength(500);
            entity.Property(e => e.Status).IsRequired().HasMaxLength(20);
            entity.Property(e => e.RejectReason).HasMaxLength(500);

            entity.HasOne(e => e.Employee)
                .WithMany(e => e.LeaveRequests)
                .HasForeignKey(e => e.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(e => e.LeaveType)
                .WithMany(e => e.LeaveRequests)
                .HasForeignKey(e => e.LeaveTypeId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<LeaveSettlement>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Adjustment).HasPrecision(5, 2);
            entity.Property(e => e.Remarks).IsRequired().HasMaxLength(500);
            entity.Property(e => e.CreatedDate).IsRequired();

            entity.HasOne(e => e.Employee)
                .WithMany(e => e.LeaveSettlements)
                .HasForeignKey(e => e.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(e => e.LeaveType)
                .WithMany(e => e.LeaveSettlements)
                .HasForeignKey(e => e.LeaveTypeId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        SeedData(modelBuilder);
    }

    private static void SeedData(ModelBuilder modelBuilder)
    {
        var hireDate = new DateTime(2020, 1, 15);

        modelBuilder.Entity<Employee>().HasData(
            new Employee
            {
                Id = 1,
                Name = "Shoaib",
                Email = "Shoaibsarwarali1@company.com",
                HireDate = hireDate
            });

        modelBuilder.Entity<LeaveType>().HasData(
            new LeaveType { Id = 1, Name = "Vacation", DefaultBalance = 20, IsAccrued = true, AccrualRate = 1.25m },
            new LeaveType { Id = 2, Name = "Sick", DefaultBalance = 10, IsAccrued = false, AccrualRate = 0 },
            new LeaveType { Id = 3, Name = "Casual", DefaultBalance = 8, IsAccrued = false, AccrualRate = 0 },
            new LeaveType { Id = 4, Name = "Maternity", DefaultBalance = 90, IsAccrued = false, AccrualRate = 0 });

        modelBuilder.Entity<LeaveBalance>().HasData(
            new LeaveBalance { Id = 1, EmployeeId = 1, LeaveTypeId = 1, Balance = 20 },
            new LeaveBalance { Id = 2, EmployeeId = 1, LeaveTypeId = 2, Balance = 10 },
            new LeaveBalance { Id = 3, EmployeeId = 1, LeaveTypeId = 3, Balance = 8 },
            new LeaveBalance { Id = 4, EmployeeId = 1, LeaveTypeId = 4, Balance = 90 });
    }
}
