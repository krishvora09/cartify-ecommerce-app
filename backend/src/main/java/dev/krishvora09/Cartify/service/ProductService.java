package dev.krishvora09.Cartify.service;

import dev.krishvora09.Cartify.config.FileStorageConfig;
import dev.krishvora09.Cartify.model.Product;
import dev.krishvora09.Cartify.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private FileStorageConfig fileStorageConfig;

    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    public Product getProductById(int id) {
        return productRepo.findById(id).orElse(new Product(-1));
    }

    public Product addOrUpdateProduct(Product product, MultipartFile imageFile) throws IOException {
        String uploadDir = fileStorageConfig.getUploadDir();
        String fileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();

        Path filePath = Paths.get(uploadDir + fileName);
        Files.write(filePath, imageFile.getBytes());
        product.setImageName(fileName);
        product.setImageUrl(fileStorageConfig.getBaseUrl() + fileName);

        return productRepo.save(product);
    }

    public void deleteProduct(int id) {
        productRepo.deleteById(id);
    }

    public Page<Product> getProductsPaginated(String category, Pageable pageable) {
        if (category != null && !category.trim().isEmpty()) {
            return productRepo.findByCategoryIgnoreCase(category.trim(), pageable);
        }

        return productRepo.findAll(pageable);
    }

    public List<Product> searchProducts(String keyword) {
        return productRepo.searchProducts(keyword);
    }
}
