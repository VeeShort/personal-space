using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PersonalSpace.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddPhotos : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Photos",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    Full_Bytes = table.Column<long>(type: "INTEGER", nullable: false),
                    Full_Filename = table.Column<string>(type: "TEXT", nullable: false),
                    Full_Height = table.Column<int>(type: "INTEGER", nullable: false),
                    Full_Width = table.Column<int>(type: "INTEGER", nullable: false),
                    Thumb_Bytes = table.Column<long>(type: "INTEGER", nullable: false),
                    Thumb_Filename = table.Column<string>(type: "TEXT", nullable: false),
                    Thumb_Height = table.Column<int>(type: "INTEGER", nullable: false),
                    Thumb_Width = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Photos", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Photos");
        }
    }
}
