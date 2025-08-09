using JobPortallApi.Models;
using Microsoft.EntityFrameworkCore;

namespace JobPortallApi.Modals
{
    public class ApplicationDbContext:DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
            
        }
        public DbSet<Job> Job { get; set; }
        public DbSet<Recruiter> Recruiter { get; set; }
        public DbSet<Candidate> Candidate { get; set; }

    }
}
