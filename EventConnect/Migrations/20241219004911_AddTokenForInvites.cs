using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EventConnect.Migrations
{
    /// <inheritdoc />
    public partial class AddTokenForInvites : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Token",
                table: "EventParticipant",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Token",
                table: "EventParticipant");
        }
    }
}
