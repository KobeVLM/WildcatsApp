package com.csit340.wildcatsapp.service;

import com.csit340.wildcatsapp.config.FileUploadConfig;
import com.csit340.wildcatsapp.util.Constants;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FileStorageService {

    private final FileUploadConfig fileUploadConfig;

    public String storeFile(MultipartFile file) throws IOException {
        // Validate file type
        String contentType = file.getContentType();
        if (contentType == null || !isAllowedFileType(contentType)) {
            throw new IllegalArgumentException("Invalid file type. Only JPEG and PNG images are allowed.");
        }

        // Validate file size
        if (file.getSize() > Constants.MAX_FILE_SIZE) {
            throw new IllegalArgumentException("File size exceeds maximum allowed size (5MB).");
        }

        // Generate unique filename
        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
        String extension = getFileExtension(originalFilename);
        String filename = UUID.randomUUID().toString() + "." + extension;

        // Save file
        Path uploadPath = Paths.get(fileUploadConfig.getUploadDir());
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        return filename;
    }

    public Resource loadFileAsResource(String filename) throws MalformedURLException {
        Path filePath = Paths.get(fileUploadConfig.getUploadDir()).resolve(filename).normalize();
        Resource resource = new UrlResource(filePath.toUri());

        if (resource.exists() && resource.isReadable()) {
            return resource;
        } else {
            throw new RuntimeException("File not found: " + filename);
        }
    }

    public void deleteFile(String filename) throws IOException {
        Path filePath = Paths.get(fileUploadConfig.getUploadDir()).resolve(filename);
        Files.deleteIfExists(filePath);
    }

    private boolean isAllowedFileType(String contentType) {
        return Arrays.asList(Constants.ALLOWED_FILE_TYPES).contains(contentType);
    }

    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "jpg";
        }
        return filename.substring(filename.lastIndexOf(".") + 1);
    }
}
