using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MalnadTrails.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class ShortEnquiryReferences : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Reference",
                table: "enquiries",
                type: "character varying(35)",
                maxLength: 35,
                nullable: true);

            migrationBuilder.Sql("""
                UPDATE enquiries SET "Reference" = 'MT-' || upper(replace("Id"::text, '-', ''));
                """);

            migrationBuilder.AlterColumn<string>(
                name: "Reference",
                table: "enquiries",
                type: "character varying(35)",
                maxLength: 35,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(35)",
                oldMaxLength: 35,
                oldNullable: true);

            migrationBuilder.CreateIndex(
                name: "UX_enquiries_Reference",
                table: "enquiries",
                column: "Reference",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "UX_enquiries_Reference",
                table: "enquiries");

            migrationBuilder.DropColumn(
                name: "Reference",
                table: "enquiries");
        }
    }
}
