using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GMS.Reconciliation.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class change_strings_to_ints : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ActionRequired",
                table: "ComparisonResults");

            migrationBuilder.DropColumn(
                name: "Conclusion",
                table: "ComparisonResults");

            migrationBuilder.AddColumn<int>(
                name: "ActionRequiredId",
                table: "ComparisonResults",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "ConclusionId",
                table: "ComparisonResults",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Remarks",
                table: "ComparisonResults",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ActionRequiredId",
                table: "ComparisonResults");

            migrationBuilder.DropColumn(
                name: "ConclusionId",
                table: "ComparisonResults");

            migrationBuilder.DropColumn(
                name: "Remarks",
                table: "ComparisonResults");

            migrationBuilder.AddColumn<string>(
                name: "ActionRequired",
                table: "ComparisonResults",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Conclusion",
                table: "ComparisonResults",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
