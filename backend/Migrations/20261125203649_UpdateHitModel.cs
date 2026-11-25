using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PersonalSpace.Api.Migrations
{
    /// <inheritdoc />
    public partial class UpdateHitModel : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("DELETE FROM Hits;");
            migrationBuilder.DropPrimaryKey(
                name: "PK_Hits",
                table: "Hits");

            migrationBuilder.RenameColumn(
                name: "SeenAtUtc",
                table: "Hits",
                newName: "Date");

            migrationBuilder.RenameColumn(
                name: "Id",
                table: "Hits",
                newName: "Count");

            migrationBuilder.AlterColumn<int>(
                name: "Count",
                table: "Hits",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(long),
                oldType: "INTEGER")
                .OldAnnotation("Sqlite:Autoincrement", true);

            migrationBuilder.AddPrimaryKey(
                name: "PK_Hits",
                table: "Hits",
                column: "Date");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_Hits",
                table: "Hits");

            migrationBuilder.RenameColumn(
                name: "Date",
                table: "Hits",
                newName: "SeenAtUtc");

            migrationBuilder.RenameColumn(
                name: "Count",
                table: "Hits",
                newName: "Id");

            migrationBuilder.AlterColumn<long>(
                name: "Id",
                table: "Hits",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "INTEGER")
                .Annotation("Sqlite:Autoincrement", true);

            migrationBuilder.AddPrimaryKey(
                name: "PK_Hits",
                table: "Hits",
                column: "Id");
        }
    }
}
