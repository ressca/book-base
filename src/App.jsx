import { useState, useEffect } from 'react'

function App() {
	const API = 'https://openlibrary.org/search.json';
	const [books, setBooks] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [expandedBookId, setExpandedBookId] = useState(null);
	const [genre, setGenre] = useState('Historyczne');
	const [searchTerm, setSearchTerm] = useState('Historyczne');

	async function fetchBooks(searchedGenre = genre) {
		try {
			const response = await fetch(`${API}?q=${searchedGenre}&limit=20`);
			const data = await response.json();
			setBooks(data.docs);
		} catch (error) {
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	}

	const toggleBookInfo = (bookKey) => {
		if (expandedBookId === bookKey) {
			setExpandedBookId(null);
		} else {
			setExpandedBookId(bookKey);
		}
	};

	useEffect(() => {
		fetchBooks();
	}, []);

	return (
		<>
			<header>
				<h1>Książki {genre}</h1>
			</header>

			<div className='search'>
				<p>Wyszukaj gatunek książek:</p>
				<input 
					type="text" 
					value={searchTerm} 
					onChange={(e) => setSearchTerm(e.target.value)} 
					placeholder="Szukaj" 
				/>
				<button onClick={() => {
					setGenre(searchTerm);
					fetchBooks(searchTerm);
				}}>Szukaj</button>
			</div>

			{isLoading ? (
				<p className='loading'>Ładowanie...</p>
			) : (
				<div className='book-container'>
					{books.map((book) => (
						<div className='book-card' key={book.key}>
							<p className='title'>{book.title}</p>
							{book.cover_i ? (
								<img
									src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
									className='book-cover'
								/>
							) : (
									<div className="book-cover">Brak okładki</div>
							)}
							<p className='author'>
								<span>Autorstwa:</span><br/>
								{book.author_name?.join(', ')}
							</p>

							<button
								className='more-info'
								onClick={() => toggleBookInfo(book.key)}
							>
								{expandedBookId === book.key ? 'Mniej informacji' : 'Więcej informacji'}
							</button>

							{expandedBookId === book.key && (
									<p className='publish-year'>
										Rok wydania: {book.first_publish_year}
									</p>
							)}
						</div>
					))}
				</div>
			)}
		</>
	)
}

export default App