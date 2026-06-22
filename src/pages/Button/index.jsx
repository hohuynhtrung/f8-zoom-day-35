import style from "./ButtonPage.module.scss";
import Button from "../../components/Button";

export default function ButtonPage() {
  return (
    <div className={style["btn-container"]}>
      <h1>Button Components</h1>

      <div className={style["btn-grid"]}>
        <div className={style["btn-item"]}>
          <h3>Basic Button</h3>
          <Button>Click me</Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Primary Button</h3>
          <Button primary>Primary Button</Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Link Button</h3>
          <Button href="https://f8.edu.vn/" target="_blank">
            Go to F8
          </Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Size Button</h3>
          <div className={style["flex-group"]}>
            <Button size="small">Small</Button>
            <Button size="medium">Medium</Button>
            <Button size="large">Large</Button>
          </div>
        </div>

        <div className={style["btn-item"]}>
          <h3>Shape Button</h3>
          <div className={style["flex-group"]}>
            <Button bordered>Bordered</Button>
            <Button rounded>Rounded</Button>
            <Button primary rounded>
              Primary Rounded
            </Button>
          </div>
        </div>

        <div className={style["btn-item"]}>
          <h3>Click Button</h3>
          <Button onClick={() => alert("Clicked!")}>Click</Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Disable Button</h3>
          <Button disabled onClick={() => console.log("Should not log")}>
            Disable Button
          </Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Loading Button</h3>
          <Button loading onClick={() => console.log("Should not log")}>
            Loading Button
          </Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Custom className</h3>
          <Button className={style["my-custom-class"]}>Custom Styled</Button>
        </div>

        <div className={style["btn-item"]}>
          <h3>Button</h3>
          <Button primary>
            <span style={{ marginRight: "6px" }}>📧</span>Send Email
          </Button>
        </div>
      </div>
    </div>
  );
}
