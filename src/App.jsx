import Todo from "./component/Todo";
import {AppDataProvider} from "./component/NewContext"
export default function App() {
  return (
    <>
      <AppDataProvider>
        <Todo />
      </AppDataProvider>
    </>
  );
}