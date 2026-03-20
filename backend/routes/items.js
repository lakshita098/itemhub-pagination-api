const express = require('express');
const router = express.Router();
const { items } = require('../data/mockData');

// GET /api/categories - Return all unique categories
router.get('/categories', (req, res) => {
  try {
    const categories = [...new Set(items.map(item => item.category))];
    res.json(categories);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// GET /api/items - Paginated, filtered, and sorted items
router.get('/items', (req, res) => {
  try {
    let {
      page = 1,
      limit = 10,
      search = '',
      category = '',
      sortBy = 'name',
      order = 'asc'
    } = req.query;

    const pageNum = parseInt(page);
    let limitNum = parseInt(limit);

    if (isNaN(pageNum) || pageNum < 1) {
        return res.status(400).json({ success: false, message: "Invalid page number" });
    }
    if (isNaN(limitNum) || limitNum < 1) {
        return res.status(400).json({ success: false, message: "Invalid limit number" });
    }
    
    // Max limit is 100
    if (limitNum > 100) limitNum = 100;

    let filteredItems = [...items];

    // 1. Filter by search string (case-insensitive)
    if (search) {
      const searchLower = search.toLowerCase();
      filteredItems = filteredItems.filter(item => 
        item.name.toLowerCase().includes(searchLower) || 
        item.description.toLowerCase().includes(searchLower)
      );
    }

    // 2. Filter by exact category
    if (category) {
      filteredItems = filteredItems.filter(item => item.category === category);
    }

    // 3. Sort items
    if (sortBy) {
        filteredItems.sort((a, b) => {
            let valA = a[sortBy];
            let valB = b[sortBy];

            // Case-insensitive sorting for strings
            if (typeof valA === 'string') valA = valA.toLowerCase();
            if (typeof valB === 'string') valB = valB.toLowerCase();

            if (valA < valB) return order === 'desc' ? 1 : -1;
            if (valA > valB) return order === 'desc' ? -1 : 1;
            return 0;
        });
    }

    // 4. Pagination (AFTER filtering and sorting)
    const totalItems = filteredItems.length;
    const totalPages = Math.ceil(totalItems / limitNum);
    
    // Ensure currentPage doesn't exceed totalPages, but at least 1 if empty
    const currentPage = totalItems === 0 ? 1 : (pageNum > totalPages ? totalPages : pageNum);
    
    const startIndex = (currentPage - 1) * limitNum;
    const endIndex = Math.min(startIndex + limitNum, totalItems);

    const hasNextPage = currentPage < totalPages;
    const hasPrevPage = currentPage > 1;

    // Slice the filtered/sorted array for the current page
    const paginatedItems = filteredItems.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: paginatedItems,
      pagination: {
        currentPage,
        totalPages,
        totalItems,
        itemsPerPage: limitNum,
        hasNextPage,
        hasPrevPage,
        nextPage: hasNextPage ? currentPage + 1 : null,
        prevPage: hasPrevPage ? currentPage - 1 : null
      },
      filters: { search, category, sortBy, order }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: "Invalid parameters or server error" });
  }
});

module.exports = router;
