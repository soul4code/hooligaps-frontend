import { Link } from "react-router";
import { Button, Card } from "flowbite-react";

const RootPage = () => {
  return (
    <Card>
      <Button as={Link} to="/form">
        Форма (Страница 2)
      </Button>
      <Button as={Link} to="/table">
        Таблица (Страница 3)
      </Button>
    </Card>
  );
};

export default RootPage;
