import ExpandText from "./ExpandText";

export default function App() {
  return (
    <div>
      <ExpandText NumWords={10} color="red">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum optio non
        et expedita nam recusandae.
      </ExpandText>

      <ExpandText NumWords={15} color="green">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum optio non
        et expedita nam recusandae, laborum natus quaerat veritatis.
      </ExpandText>

      <ExpandText
        NumWords={30}
        bgColor="#C49a6c"
        color="#C49a6c"
        hasBorder={false}
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum optio non
        et expedita nam recusandae, laborum natus quaerat veritatis ad
        praesentium unde.
      </ExpandText>
    </div>
  );
}
