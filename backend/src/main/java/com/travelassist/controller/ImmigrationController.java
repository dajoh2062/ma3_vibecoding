package com.travelassist.controller;

import com.travelassist.model.ImmigrationRequest;
import com.travelassist.model.ImmigrationResponse;
import com.travelassist.service.ImmigrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/immigration")
public class ImmigrationController {
    
    @Autowired
    private ImmigrationService immigrationService;
    
    @PostMapping("/check")
    public ResponseEntity<ImmigrationResponse> checkImmigration(@RequestBody ImmigrationRequest request) {
        ImmigrationResponse response = immigrationService.checkImmigrationRules(request);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/countries")
    public ResponseEntity<List<ImmigrationService.Country>> getCountries() {
        return ResponseEntity.ok(immigrationService.getAllCountries());
    }
}

