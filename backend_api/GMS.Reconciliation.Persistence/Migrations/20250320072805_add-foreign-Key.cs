using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GMS.Reconciliation.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class addforeignKey : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_DocumentExtracts_DocumentId",
                table: "DocumentExtracts",
                column: "DocumentId");

            migrationBuilder.AddForeignKey(
                name: "FK_DocumentExtracts_Documents_DocumentId",
                table: "DocumentExtracts",
                column: "DocumentId",
                principalTable: "Documents",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_DocumentExtracts_Documents_DocumentId",
                table: "DocumentExtracts");

            migrationBuilder.DropIndex(
                name: "IX_DocumentExtracts_DocumentId",
                table: "DocumentExtracts");
        }
    }
}
