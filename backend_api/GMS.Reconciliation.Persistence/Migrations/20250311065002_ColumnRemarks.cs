using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GMS.Reconciliation.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ColumnRemarks : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Remarks",
                table: "ReconciliationRequests",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Remarks",
                table: "ReconciliationRequests");
        }
    }
}
