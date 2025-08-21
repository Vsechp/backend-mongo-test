import mongoose from 'mongoose';

export async function getBooks(req, res) {
  const pageNum = parseInt(req.query.page) || 1;
  const perPage = 5;
  
  try {
    const totalBooks = await mongoose.model('Book').countDocuments();
    const totalPages = Math.ceil(totalBooks / perPage);
    
    const bookList = await mongoose.model('Book').aggregate([
      { $sort: { _id: 1 } },
      { $lookup: {
        from: 'authors',
        localField: 'author',
        foreignField: '_id',
        as: 'authorInfo'
      }},
      { $addFields: {
        authorName: { $first: '$authorInfo.name' }
      }},
      { $project: { 
        authorInfo: 0,
        __v: 0
      } },
      { $skip: (pageNum - 1) * perPage },
      { $limit: perPage }
    ]);
    
    res.json({
      books: bookList,
      pagesCount: totalPages,
      totalCount: totalBooks
    });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'internal server error' });
  }
}
