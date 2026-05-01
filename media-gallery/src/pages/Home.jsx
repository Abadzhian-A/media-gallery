import GalleryCard from '../components/GalleryCard'

const mockGalleries = [
    { id: 1, title: 'Відпустка 2024', description: 'Фото з подорожі', privacy: 'public' },
    { id: 2, title: 'Сімейні фото', description: 'Особисті спогади', privacy: 'private' },
    { id: 3, title: 'Проєкт роботи', description: 'Для команди', privacy: 'link' },
]

function Home() {
    return (
        <div className="home">
            <h2>Галереї</h2>
            <div className="gallery-grid">
                {mockGalleries.map(gallery => (
                    <GalleryCard key={gallery.id} gallery={gallery} />
                ))}
            </div>
        </div>
    )
}

export default Home
