using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EventConnect.Migrations
{
    /// <inheritdoc />
    public partial class AddLatitudeLongitude : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Coordinates",
                table: "Localizations");

            migrationBuilder.AddColumn<double>(
                name: "Latitude",
                table: "Localizations",
                type: "float",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<double>(
                name: "Longitude",
                table: "Localizations",
                type: "float",
                nullable: false,
                defaultValue: 0.0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Latitude",
                table: "Localizations");

            migrationBuilder.DropColumn(
                name: "Longitude",
                table: "Localizations");

            migrationBuilder.AddColumn<string>(
                name: "Coordinates",
                table: "Localizations",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
