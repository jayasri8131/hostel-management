package com.example.Backend.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Backend.Modal.Resident;
import com.example.Backend.Services.ResidentService;

// @CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class ResidentController {

    private final ResidentService Residentservice;

    public ResidentController(ResidentService Residentservice) {
        this.Residentservice = Residentservice;
    }

    @GetMapping("/Resident")
    public ResponseEntity<List<Resident>> getAllResident() {
        return ResponseEntity.ok(Residentservice.getAllResident());
    }

    @GetMapping("/Resident/{id}")
    public ResponseEntity<Resident> getResidentById(@PathVariable Long id) {
        return Residentservice.getResidentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/Resident")
    public ResponseEntity<Resident> addResident(@RequestBody Resident Resident) {
        return ResponseEntity.status(HttpStatus.CREATED).body(Residentservice.addResident(Resident));
    }

    @PutMapping("/Resident/{id}")
    public ResponseEntity<Resident> updateResident(@PathVariable Long id, @RequestBody Resident Resident) {
        return Residentservice.updateResident(id, Resident)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/Resident/{id}")
    public ResponseEntity<String> deleteResident(@PathVariable Long id) {
        if (Residentservice.deleteResident(id)) {
            return ResponseEntity.ok("Resident deleted");
        }
        return ResponseEntity.notFound().build();
    } 
}
