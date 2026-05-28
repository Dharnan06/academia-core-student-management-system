package SM.example.studentmanagement.entity;

import SM.example.studentmanagement.enums.Department;
import SM.example.studentmanagement.enums.Qualification;
import SM.example.studentmanagement.enums.Role;
import SM.example.studentmanagement.enums.Section;
import jakarta.persistence.*;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Teacher extends Person{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    @Pattern(regexp = "\\d{12}" , message = " Employee ID Must Be In 12 Digits")
    private String employeeId;

    @Enumerated(EnumType.STRING)
    private Qualification qualification;

    @Enumerated(EnumType.STRING)
    private Department department;

    @ElementCollection
    @Enumerated(EnumType.STRING)
    private List<Section> sectionsHandled;

    private LocalDate dateOfJoining;
    private String specialization;
    private Integer experience;

    @Enumerated(EnumType.STRING)
    private Role role;

    private String address;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public @Pattern(regexp = "\\d{12}", message = " Employee ID Must Be In 12 Digits") String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(@Pattern(regexp = "\\d{12}", message = " Employee ID Must Be In 12 Digits") String employeeId) {
        this.employeeId = employeeId;
    }

    public Qualification getQualification() {
        return qualification;
    }

    public void setQualification(Qualification qualification) {
        this.qualification = qualification;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<Section> getSectionsHandled() {
        return sectionsHandled;
    }

    public void setSectionsHandled(List<Section> sectionsHandled) {
        this.sectionsHandled = sectionsHandled;
    }

    public LocalDate getDateOfJoining() {
        return dateOfJoining;
    }

    public void setDateOfJoining(LocalDate dateOfJoining) {
        this.dateOfJoining = dateOfJoining;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public Integer getExperience() {
        return experience;
    }

    public void setExperience(Integer experience) {
        this.experience = experience;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}
