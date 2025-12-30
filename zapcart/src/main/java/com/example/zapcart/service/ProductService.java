package com.example.zapcart.service;

import com.example.zapcart.model.Product;
import com.example.zapcart.model.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public Product saveProduct(Product product) {
        // Save the product to the database and return the saved product
        return productRepository.save(product);
    }
    public Iterable<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public void deleteProductById(Long id) {
        productRepository.deleteById(id);
    }

}
