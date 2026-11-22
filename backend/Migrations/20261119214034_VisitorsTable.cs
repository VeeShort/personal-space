using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PersonalSpace.Api.Migrations
{
    /// <inheritdoc />
    public partial class VisitorsTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("""
                CREATE TABLE IF NOT EXISTS "Visitors" (
                    "IpHash" TEXT NOT NULL,
                    "FirstSeenUtc" TEXT NOT NULL
                );
                """);

            migrationBuilder.Sql("""
                CREATE TABLE "Visitors_new" (
                    "IpHash" TEXT NOT NULL CONSTRAINT "PK_Visitors" PRIMARY KEY,
                    "FirstSeenUtc" TEXT NOT NULL
                );
                """);
            migrationBuilder.Sql("""
                INSERT INTO "Visitors_new" ("IpHash", "FirstSeenUtc")
                SELECT "IpHash", MIN("FirstSeenUtc") FROM "Visitors" GROUP BY "IpHash";
                """);

            migrationBuilder.Sql("""DROP TABLE "Visitors";""");
            migrationBuilder.Sql("""ALTER TABLE "Visitors_new" RENAME TO "Visitors";""");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("""
                CREATE TABLE "Visitors_old" (
                    "Id" INTEGER NOT NULL CONSTRAINT "PK_Visitors" PRIMARY KEY AUTOINCREMENT,
                    "IpHash" TEXT NOT NULL,
                    "FirstSeenUtc" TEXT NOT NULL
                );
                """);
            migrationBuilder.Sql("""
                INSERT INTO "Visitors_old" ("IpHash", "FirstSeenUtc")
                SELECT "IpHash", "FirstSeenUtc" FROM "Visitors";
                """);
            migrationBuilder.Sql("""DROP TABLE "Visitors";""");
            migrationBuilder.Sql("""ALTER TABLE "Visitors_old" RENAME TO "Visitors";""");
            migrationBuilder.Sql("""CREATE UNIQUE INDEX "IX_Visitors_IpHash" ON "Visitors" ("IpHash");""");
        }
    }
}
