export function getIngredients(meal: Record<string, any>): string[] {
    const ingredients: string[] = [];
    for (let i= 1; i <= 20; i++) {
        const ing = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if(ing && typeof ing === 'string' && ing.trim() !== '' ) {
            ingredients.push(measure ? `${measure.trim()} ${ing.trim()}` : ing.trim());
        }
    }
    return ingredients;
}