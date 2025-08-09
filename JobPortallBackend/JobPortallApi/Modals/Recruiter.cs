using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using JobPortallApi.Modals;



namespace JobPortallApi.Models
{
    public class Recruiter
    {
        [Key]
        public int RecruiterId { get; set; }

        [Required]
        [StringLength(100)]
        public string RecruiterName { get; set; }

        [Required]
        [EmailAddress]
        public string EmailId { get; set; }

        [Required]
        [DataType(DataType.Password)]
        public string Password { get; set; }

        //  If Recruiter can post multiple jobs
        //public ICollection<Job>? Job { get; set; } = null;
    }
}
