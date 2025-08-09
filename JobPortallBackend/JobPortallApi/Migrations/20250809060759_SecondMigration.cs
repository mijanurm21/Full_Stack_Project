using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobPortallApi.Migrations
{
    /// <inheritdoc />
    public partial class SecondMigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Job_Recruiter_RecruiterId",
                table: "Job");

            migrationBuilder.AlterColumn<int>(
                name: "RecruiterId",
                table: "Job",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddForeignKey(
                name: "FK_Job_Recruiter_RecruiterId",
                table: "Job",
                column: "RecruiterId",
                principalTable: "Recruiter",
                principalColumn: "RecruiterId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Job_Recruiter_RecruiterId",
                table: "Job");

            migrationBuilder.AlterColumn<int>(
                name: "RecruiterId",
                table: "Job",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Job_Recruiter_RecruiterId",
                table: "Job",
                column: "RecruiterId",
                principalTable: "Recruiter",
                principalColumn: "RecruiterId",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
