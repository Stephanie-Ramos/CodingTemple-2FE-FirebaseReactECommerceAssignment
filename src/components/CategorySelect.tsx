import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../services/api";

type CategorySelectProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

function CategorySelect({
  selectedCategory,
  onCategoryChange,
}: CategorySelectProps) {
  const {
    data: categories,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  if (isLoading) {
    return <p>Loading categories...</p>;
  }

  if (error) {
    return <p>Error loading categories.</p>;
  }

  return (
    <select
      className="form-select mb-4"
      value={selectedCategory}
      onChange={(e) => onCategoryChange(e.target.value)}
    >
      <option value="">All Categories</option>

      {categories?.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}

export default CategorySelect;