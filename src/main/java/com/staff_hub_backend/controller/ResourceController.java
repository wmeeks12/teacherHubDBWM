package com.staff_hub_backend.controller;

import com.staff_hub_backend.entity.Category;
import com.staff_hub_backend.entity.Resource;
import com.staff_hub_backend.service.ResourceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/v1/resources")
public class ResourceController {

    @Autowired
    private ResourceService resourceService;

    @GetMapping("")
    public List<Resource> getAllResources() {return resourceService.getAllResources();}

    @GetMapping("/{id}")
    public Resource getResourceById(@PathVariable Long id) {return resourceService.getResourceById(id).get();}

    @DeleteMapping("/{id}")
    public void deleteResource(@PathVariable Long id){
        resourceService.deleteResource(id);
    }

    @PutMapping("/{id}")
    public Resource updateResource(@PathVariable Long id,@RequestBody Resource updatedResource){
        return resourceService.updateResource(id, updatedResource);
    }

    @PostMapping
    public Resource createResource(@RequestBody Resource resource) {
        return resourceService.createResource(resource);
    }

}
