interface CategoryItemProps {
    imageUrl: string;
    categoryName: string;
    handleCategoryClick: (name: string) => void;
}

const CategoryItem = ({ imageUrl, categoryName, handleCategoryClick }: CategoryItemProps) => {
    return (
        <div className="category-item" onClick={() => handleCategoryClick(categoryName)}>
            <img height={20} width={20} src={imageUrl} alt="" />
            <span>{categoryName}</span>
        </div>
    )
}

export default CategoryItem

// react router
// nested routing- layout/outlet/ex.products, product/details
// dynamic routing- need to pass the id in ur