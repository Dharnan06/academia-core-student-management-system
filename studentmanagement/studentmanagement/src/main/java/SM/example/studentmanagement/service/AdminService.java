package SM.example.studentmanagement.service;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.entity.Teacher;
import SM.example.studentmanagement.exceptions.AlreadyExistsException;
import SM.example.studentmanagement.exceptions.NotFoundException;
import SM.example.studentmanagement.repository.StudentRepository;
import SM.example.studentmanagement.repository.TeacherRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

@Service
public class AdminService {

    private final String UPLOAD_DIR = "uploads/images/";

    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    public AdminService(StudentRepository studentRepository,TeacherRepository teacherRepository){
        this.studentRepository=studentRepository;
        this.teacherRepository=teacherRepository;
    }

    public Student addNewStudent(Student student, MultipartFile imageFile) throws IOException {
        if (studentRepository.existsByRegisterNumber(student.getRegisterNumber())) {
            throw new AlreadyExistsException("Registration number " + student.getRegisterNumber() + " is already assigned to another student.");
        }

        // 1. Process Image
        if (imageFile != null && !imageFile.isEmpty()) {
            String fileName = "STU_" + student.getRegisterNumber() + "_" + imageFile.getOriginalFilename();
            student.setPhotoPath(saveImage(imageFile, fileName));
        }

        // 2. Your Password Logic
        if(student.getDateOfBirth() != null) {
            int birthYear = student.getDateOfBirth().getYear();
            String defaultPassword = student.getName().replace(" ", "") + birthYear;
            student.setPassword(defaultPassword);
        }
        return studentRepository.save(student);
    }

    public Teacher addNewTeacher(Teacher teacher, MultipartFile imageFile) throws IOException {
        if(teacherRepository.existsByEmployeeId(teacher.getEmployeeId())){
            throw new AlreadyExistsException("Employee ID " + teacher.getEmployeeId() +" is already assigned to another Teacher.");
        }

        // 1. Process Image
        if (imageFile != null && !imageFile.isEmpty()) {
            String fileName = "TEA_" + teacher.getEmployeeId() + "_" + imageFile.getOriginalFilename();
            teacher.setPhotoPath(saveImage(imageFile, fileName));
        }

        // 2. Your Password Logic
        if (teacher.getDateOfBirth() != null) {
            int birthYear = teacher.getDateOfBirth().getYear();
            String defaultPassword = teacher.getName().replace(" ", "") + birthYear;
            teacher.setPassword(defaultPassword);
        }
        return teacherRepository.save(teacher);
    }

    // Helper method to handle file writing
    private String saveImage(MultipartFile file, String fileName) throws IOException {
        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        return "/" + UPLOAD_DIR + fileName; // Returns path for the frontend to use
    }

    public Student assignMentor(String registerNumber, String employeeId) {
        Student student = studentRepository.findByRegisterNumber(registerNumber)
                .orElseThrow(() -> new NotFoundException("Student not found"));

        // We reuse your TeacherService (you'll need to inject it) or TeacherRepository
        Teacher teacher = teacherRepository.findByEmployeeId(employeeId)
                .orElseThrow(() -> new NotFoundException("Teacher not found"));

        student.setMentor(teacher);

        return studentRepository.save(student);
    }

    public Student updateStudent(String studentRegisterNumber, Student studentUpdatedData) {
        Student student = studentRepository.findByRegisterNumber(studentRegisterNumber)
                .orElseThrow(() -> new NotFoundException("Student not found"));

        student.setName(studentUpdatedData.getName());
        student.setMobileNumber(studentUpdatedData.getMobileNumber());
        student.setAddress(studentUpdatedData.getAddress());
        student.setFatherMobileNumber(studentUpdatedData.getFatherMobileNumber());
        student.setFatherName(studentUpdatedData.getFatherName());
        student.setPerformance(studentUpdatedData.getPerformance());
        student.setDateOfBirth(studentUpdatedData.getDateOfBirth());
        student.setEmail(studentUpdatedData.getEmail());
        student.setMobileNumber(studentUpdatedData.getMobileNumber());
        return studentRepository.save(student);
    }

    public void deleteStudent(String registerNumber) {
        Student student = studentRepository.findByRegisterNumber(registerNumber)
                .orElseThrow(() -> new NotFoundException("Student with Registration Number " + registerNumber + " not found."));
        studentRepository.delete(student);
    }

    public void deleteTeacher(String employeeId) {
        Teacher teacher = teacherRepository.findByEmployeeId(employeeId)
                .orElseThrow(() -> new NotFoundException("Teacher with Employee ID " + employeeId + " not found."));
        teacherRepository.delete(teacher);
    }

}
