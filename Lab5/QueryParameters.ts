export default function QueryParameters(app: any) {
  const calculator = (req: any, res: any) => {
    const { a, b, operation } = req.query;
    let result = 0;
    switch (operation) {
      case "add":
        result = parseInt(a) + parseInt(b);
        break;
      case "subtract":
        result = parseInt(a) - parseInt(b);
        break;
      case "multiply":
        result = parseInt(a) * parseInt(b);
        break;
      case "divide":
        result = parseInt(a) / parseInt(b);
        break;
      default:
        res.send("Invalid operation")
    }
    res.send(result.toString());
  };
  app.get("/lab5/calculator", calculator);
}

