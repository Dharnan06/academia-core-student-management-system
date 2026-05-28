package SM.example.studentmanagement.entity;

import SM.example.studentmanagement.enums.Gender;
import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.MappedSuperclass;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@AllArgsConstructor
@NoArgsConstructor
@MappedSuperclass
public class Person {

    @NotBlank(message = "Name Must Be Filled")
    private String name;

    @Column(unique = true)
    @Pattern(regexp = "\\d{10}" , message = " Mobile Number Should Be In 10 Digits ")
    private String mobileNumber;

    @Column(unique = true , nullable = false)
    @Email(message = "Invalid Email")
    private String email;

    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    private String photoPath;

    private String password;

    public @NotBlank(message = "Name Must Be Filled") String getName() {
        return name;
    }

    public void setName(@NotBlank(message = "Name Must Be Filled") String name) {
        this.name = name;
    }

    public @Pattern(regexp = "\\d{10}", message = " Mobile Number Should Be In 10 Digits ") String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(@Pattern(regexp = "\\d{10}", message = " Mobile Number Should Be In 10 Digits ") String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public @Email(message = "Invalid Email") String getEmail() {
        return email;
    }

    public void setEmail(@Email(message = "Invalid Email") String email) {
        this.email = email;
    }

    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(LocalDate dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public Gender getGender() {
        return gender;
    }

    public void setGender(Gender gender) {
        this.gender = gender;
    }

    public String getPhotoPath() {
        return photoPath;
    }

    public void setPhotoPath(String photoPath) {
        this.photoPath = photoPath;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

}
