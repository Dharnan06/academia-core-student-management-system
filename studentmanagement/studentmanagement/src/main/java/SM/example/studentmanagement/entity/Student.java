package SM.example.studentmanagement.entity;

import SM.example.studentmanagement.enums.*;
import jakarta.persistence.*;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Entity
public class Student extends Person {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Pattern(regexp = "\\d{12}" , message = "Register number should be in 12 digits")
    @Column(unique = true)
    private String registerNumber;

    //for contact
    private String fatherName;

    @Pattern(regexp = "\\d{10}", message = "Mobile number must be exactly 10 digits")
    private String fatherMobileNumber;
    private String address;

    //college imformation
    @Enumerated(EnumType.STRING)
    private Department department;
    @Enumerated(EnumType.STRING)
    private Year year;
    @Enumerated(EnumType.STRING)
    private Section section;
    @Enumerated(EnumType.STRING)
    private Performance performance;
    private Double attendancePercentage;

    @ManyToOne
    @JoinColumn(name = "mentor_id")
    private Teacher mentor;

    private Double gpa;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public @Pattern(regexp = "\\d{12}", message = "Register number should be in 12 digits") String getRegisterNumber() {
        return registerNumber;
    }

    public void setRegisterNumber(@Pattern(regexp = "\\d{12}", message = "Register number should be in 12 digits") String registerNumber) {
        this.registerNumber = registerNumber;
    }

    public String getFatherName() {
        return fatherName;
    }

    public void setFatherName(String fatherName) {
        this.fatherName = fatherName;
    }

    public @Pattern(regexp = "\\d{10}", message = "Mobile number must be exactly 10 digits") String getFatherMobileNumber() {
        return fatherMobileNumber;
    }

    public void setFatherMobileNumber(@Pattern(regexp = "\\d{10}", message = "Mobile number must be exactly 10 digits") String fatherMobileNumber) {
        this.fatherMobileNumber = fatherMobileNumber;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Year getYear() {
        return year;
    }

    public void setYear(Year year) {
        this.year = year;
    }

    public Section getSection() {
        return section;
    }

    public void setSection(Section section) {
        this.section = section;
    }

    public Performance getPerformance() {
        return performance;
    }

    public void setPerformance(Performance performance) {
        this.performance = performance;
    }

    public Double getAttendancePercentage() {
        return attendancePercentage;
    }

    public void setAttendancePercentage(Double attendancePercentage) {
        this.attendancePercentage = attendancePercentage;
    }

    public Teacher getMentor() {
        return mentor;
    }

    public void setMentor(Teacher mentor) {
        this.mentor = mentor;
    }

    public Double getGpa() {
        return gpa;
    }

    public void setGpa(Double gpa) {
        this.gpa = gpa;
    }
}
