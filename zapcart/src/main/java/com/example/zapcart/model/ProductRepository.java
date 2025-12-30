package com.example.zapcart.model;

import org.springframework.data.repository.CrudRepository;

public interface ProductRepository extends CrudRepository<Product, Long> {
    // This will now work as the ID is Long
}
