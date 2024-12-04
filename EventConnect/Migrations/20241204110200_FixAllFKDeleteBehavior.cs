using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EventConnect.Migrations
{
    /// <inheritdoc />
    public partial class FixAllFKDeleteBehavior : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Attendees_Events_EventId",
                table: "Attendees");

            migrationBuilder.DropForeignKey(
                name: "FK_Attendees_Users_UserId",
                table: "Attendees");

            migrationBuilder.DropForeignKey(
                name: "FK_EventCategories_Events_EventsId",
                table: "EventCategories");

            migrationBuilder.DropForeignKey(
                name: "FK_EventCategories_Hobbies_CategoriesId",
                table: "EventCategories");

            migrationBuilder.DropForeignKey(
                name: "FK_Events_Localizations_LocalizationId",
                table: "Events");

            migrationBuilder.DropForeignKey(
                name: "FK_UserHobbies_Hobbies_HobbiesId",
                table: "UserHobbies");

            migrationBuilder.DropForeignKey(
                name: "FK_UserHobbies_Users_UsersId",
                table: "UserHobbies");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Addresses_AddressId",
                table: "Users");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Roles_RoleId",
                table: "Users");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Attendees",
                table: "Attendees");

            migrationBuilder.DropIndex(
                name: "IX_Attendees_UserId",
                table: "Attendees");

            migrationBuilder.DropColumn(
                name: "CreationDate",
                table: "Attendees");

            migrationBuilder.RenameColumn(
                name: "UsersId",
                table: "UserHobbies",
                newName: "UserId");

            migrationBuilder.RenameColumn(
                name: "HobbiesId",
                table: "UserHobbies",
                newName: "HobbyId");

            migrationBuilder.RenameIndex(
                name: "IX_UserHobbies_UsersId",
                table: "UserHobbies",
                newName: "IX_UserHobbies_UserId");

            migrationBuilder.RenameColumn(
                name: "EventsId",
                table: "EventCategories",
                newName: "HobbyId");

            migrationBuilder.RenameColumn(
                name: "CategoriesId",
                table: "EventCategories",
                newName: "EventId");

            migrationBuilder.RenameIndex(
                name: "IX_EventCategories_EventsId",
                table: "EventCategories",
                newName: "IX_EventCategories_HobbyId");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "Attendees",
                newName: "AttendeeId");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Attendees",
                table: "Attendees",
                columns: new[] { "AttendeeId", "EventId" });

            migrationBuilder.CreateIndex(
                name: "IX_Attendees_EventId",
                table: "Attendees",
                column: "EventId");

            migrationBuilder.AddForeignKey(
                name: "FK_Attendees_Events_EventId",
                table: "Attendees",
                column: "EventId",
                principalTable: "Events",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Attendees_Users_AttendeeId",
                table: "Attendees",
                column: "AttendeeId",
                principalTable: "Users",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_EventCategories_Events_EventId",
                table: "EventCategories",
                column: "EventId",
                principalTable: "Events",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_EventCategories_Hobbies_HobbyId",
                table: "EventCategories",
                column: "HobbyId",
                principalTable: "Hobbies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Events_Localizations_LocalizationId",
                table: "Events",
                column: "LocalizationId",
                principalTable: "Localizations",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_UserHobbies_Hobbies_HobbyId",
                table: "UserHobbies",
                column: "HobbyId",
                principalTable: "Hobbies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserHobbies_Users_UserId",
                table: "UserHobbies",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Addresses_AddressId",
                table: "Users",
                column: "AddressId",
                principalTable: "Addresses",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Roles_RoleId",
                table: "Users",
                column: "RoleId",
                principalTable: "Roles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Attendees_Events_EventId",
                table: "Attendees");

            migrationBuilder.DropForeignKey(
                name: "FK_Attendees_Users_AttendeeId",
                table: "Attendees");

            migrationBuilder.DropForeignKey(
                name: "FK_EventCategories_Events_EventId",
                table: "EventCategories");

            migrationBuilder.DropForeignKey(
                name: "FK_EventCategories_Hobbies_HobbyId",
                table: "EventCategories");

            migrationBuilder.DropForeignKey(
                name: "FK_Events_Localizations_LocalizationId",
                table: "Events");

            migrationBuilder.DropForeignKey(
                name: "FK_UserHobbies_Hobbies_HobbyId",
                table: "UserHobbies");

            migrationBuilder.DropForeignKey(
                name: "FK_UserHobbies_Users_UserId",
                table: "UserHobbies");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Addresses_AddressId",
                table: "Users");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Roles_RoleId",
                table: "Users");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Attendees",
                table: "Attendees");

            migrationBuilder.DropIndex(
                name: "IX_Attendees_EventId",
                table: "Attendees");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "UserHobbies",
                newName: "UsersId");

            migrationBuilder.RenameColumn(
                name: "HobbyId",
                table: "UserHobbies",
                newName: "HobbiesId");

            migrationBuilder.RenameIndex(
                name: "IX_UserHobbies_UserId",
                table: "UserHobbies",
                newName: "IX_UserHobbies_UsersId");

            migrationBuilder.RenameColumn(
                name: "HobbyId",
                table: "EventCategories",
                newName: "EventsId");

            migrationBuilder.RenameColumn(
                name: "EventId",
                table: "EventCategories",
                newName: "CategoriesId");

            migrationBuilder.RenameIndex(
                name: "IX_EventCategories_HobbyId",
                table: "EventCategories",
                newName: "IX_EventCategories_EventsId");

            migrationBuilder.RenameColumn(
                name: "AttendeeId",
                table: "Attendees",
                newName: "UserId");

            migrationBuilder.AddColumn<DateTime>(
                name: "CreationDate",
                table: "Attendees",
                type: "datetime2",
                nullable: false,
                defaultValueSql: "getdate()");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Attendees",
                table: "Attendees",
                columns: new[] { "EventId", "UserId" });

            migrationBuilder.CreateIndex(
                name: "IX_Attendees_UserId",
                table: "Attendees",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_Attendees_Events_EventId",
                table: "Attendees",
                column: "EventId",
                principalTable: "Events",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Attendees_Users_UserId",
                table: "Attendees",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_EventCategories_Events_EventsId",
                table: "EventCategories",
                column: "EventsId",
                principalTable: "Events",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_EventCategories_Hobbies_CategoriesId",
                table: "EventCategories",
                column: "CategoriesId",
                principalTable: "Hobbies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Events_Localizations_LocalizationId",
                table: "Events",
                column: "LocalizationId",
                principalTable: "Localizations",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserHobbies_Hobbies_HobbiesId",
                table: "UserHobbies",
                column: "HobbiesId",
                principalTable: "Hobbies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserHobbies_Users_UsersId",
                table: "UserHobbies",
                column: "UsersId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Addresses_AddressId",
                table: "Users",
                column: "AddressId",
                principalTable: "Addresses",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Roles_RoleId",
                table: "Users",
                column: "RoleId",
                principalTable: "Roles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
