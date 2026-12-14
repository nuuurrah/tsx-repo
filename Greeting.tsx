// Greeting.tsx
// Converted from Greeting.jsx to TypeScript.
//
// Steps:
//   1. Renamed the file from .jsx to .tsx (TypeScript + JSX).
//   2. Defined a GreetingProps interface describing the props.
//   3. Applied that interface to the destructured props.
//   4. Declared the return type as JSX.Element.

import React from 'react';

/**
 * Step 2: Define the shape of the props.
 * Every prop the component receives is listed here with its type.
 */
interface GreetingProps {
  name: string; // the name to greet (required)
}

/**
 * Step 3: Apply the GreetingProps type to the destructured props.
 * Step 4: Declare the return type as JSX.Element.
 */
const Greeting = ({ name }: GreetingProps): JSX.Element => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;

// Usage example:
// <Greeting name="Alice" />   -> valid
// <Greeting />                -> error: 'name' is missing
// <Greeting name={42} />      -> error: number is not assignable to string
