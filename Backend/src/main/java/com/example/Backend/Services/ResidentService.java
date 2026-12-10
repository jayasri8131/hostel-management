package com.example.Backend.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.Backend.Modal.Resident;
import com.example.Backend.Repository.ResidentRepository;

@Service
public class ResidentService {

    private final ResidentRepository ResidentRepo;

    public ResidentService(ResidentRepository ResidentRepo) {
        this.ResidentRepo = ResidentRepo;
    }

    public List<Resident> getAllResident() {
        return ResidentRepo.findAll();
    }

    public Optional<Resident> getResidentById(Long id) {
        return ResidentRepo.findById(id);
    }

    public Resident addResident(Resident Resident) {
        return ResidentRepo.save(Resident); 
    }

    public Optional<Resident> updateResident(Long id, Resident newData) {
        return ResidentRepo.findById(id).map(existing -> {
            existing.setRoomNo(newData.getRoomNo());
            existing.setBlock(newData.getBlock());
            existing.setCapacity(newData.getCapacity());
            existing.setRoomType(newData.getRoomType());
            return ResidentRepo.save(existing);
        });
    }

    public boolean deleteResident(Long id) {
        if (!ResidentRepo.existsById(id)) {
            return false;
        }
        ResidentRepo.deleteById(id);
        return true;
    }
}
