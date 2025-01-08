using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EventConnect.Migrations
{
    /// <inheritdoc />
    public partial class EventStatusFix : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "Status",
                table: "Events",
                type: "int",
                nullable: false,
                computedColumnSql: "CASE WHEN EndDate < GETDATE() THEN 2 WHEN StartDate <= GETDATE() THEN 1 ELSE 0 END",
                oldClrType: typeof(int),
                oldType: "int",
                oldComputedColumnSql: "CASE WHEN EndDate < GETDATE() THEN 2 WHEN EndDate = GETDATE() THEN 1 ELSE 0 END");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "Status",
                table: "Events",
                type: "int",
                nullable: false,
                computedColumnSql: "CASE WHEN EndDate < GETDATE() THEN 2 WHEN EndDate = GETDATE() THEN 1 ELSE 0 END",
                oldClrType: typeof(int),
                oldType: "int",
                oldComputedColumnSql: "CASE WHEN EndDate < GETDATE() THEN 2 WHEN StartDate <= GETDATE() THEN 1 ELSE 0 END");
        }
    }
}
