using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GMS.Reconciliation.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ReplaceGPNWithEmail : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "EmployeeGPN",
                table: "ReconciliationRequests",
                newName: "EmployeeEmail");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "EmployeeEmail",
                table: "ReconciliationRequests",
                newName: "EmployeeGPN");
        }
    }
}
