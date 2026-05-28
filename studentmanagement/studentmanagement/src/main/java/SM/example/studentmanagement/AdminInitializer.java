package SM.example.studentmanagement;

import SM.example.studentmanagement.entity.Admin;
import SM.example.studentmanagement.repository.AdminRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class AdminInitializer {

    private final Long id=1L;
    private final String name = "Dharnan";
    private final String email= "dharnanm@gmail.com";
    private final String mobileNumber = "9566419628";
    private final String gender = "MALE";
    private final String password = "dharnan@06";

    private final AdminRepository adminRepository;
    public AdminInitializer(AdminRepository adminRepository){
        this.adminRepository=adminRepository;
    }
    @PostConstruct
    public void initAdmin() {

        if (adminRepository.count() == 0) {
            Admin admin = new Admin();
            admin.setId(id);
            admin.setName(name);
            admin.setEmail(email);
            admin.setPassword(password);
            admin.setGender(gender);
            admin.setMobileNumber(mobileNumber);

            adminRepository.save(admin);

        }
    }
}
