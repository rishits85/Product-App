package com.example.productapp.product;

import com.example.productapp.product.dto.CreateProductRequest;
import com.example.productapp.product.dto.ProductResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    public List<ProductResponse> list() {
        return repo.findAll()
                .stream()
                .map(p -> new ProductResponse(p.getId(), p.getName())).toList();
    }

    @Transactional
    public ProductResponse create(CreateProductRequest req) {
        String name = req.name().trim();

        if (repo.existsByNameIgnoreCase(name)) {
            throw new IllegalArgumentException("Product name already exists");
        }

        Product saved = repo.save(new Product(name));
        return new ProductResponse(saved.getId(), saved.getName());
    }

    @Transactional
    public void deleteById(long id) {
        if (!repo.existsById(id)) {
            throw new IllegalArgumentException("Product not found");
        }
        repo.deleteById(id);
    }
}
