import { render } from "@testing-library/react-native";
import Card from '../Card';

describe("Card Component Tests", () => {

    test("Renderiza correctamente el título pasado por props", () => {
        const { getByText } = render(<Card 
            title={'Proyecto Programación'} 
            subtitle={'Java básico'} 
            description={'Desarrollo del primer programa en Java'} 
            date={'18-09-2024'} 
            colorImage={require("@/assets/images/yellowImg.png")} 
            onPress={function (): void { throw new Error('Function not implemented.');} }
            />);

        expect(getByText("Proyecto Programación")).toBeTruthy();
        expect(getByText("Java básico")).toBeTruthy();
        expect(getByText("Desarrollo del primer programa en Java")).toBeTruthy();
        expect(getByText('18-09-2024')).toBeTruthy();
    });
})
