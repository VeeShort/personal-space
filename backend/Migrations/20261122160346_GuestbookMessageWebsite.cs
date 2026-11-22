using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PersonalSpace.Api.Migrations
{
    /// <inheritdoc />
    public partial class GuestbookMessageWebsite : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Website",
                table: "GuestbookMessages",
                type: "TEXT",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Website",
                table: "GuestbookMessages");
        }
    }
}
