// Counter.tsx
// Converted from Counter.jsx to TypeScript.
//
// Steps:
//   1. Renamed the file from .jsx to .tsx.
//   2. Defined a CounterProps interface (empty: no props yet).
//   3. Defined a CounterState interface (count: number).
//   4. Passed both types as generics: Component<CounterProps, CounterState>.
//   5. Typed the state property with CounterState.
//   6. Typed increment() as returning void and used functional setState.
//   7. Fixed a bug: "return" and "(" must be on the same line, otherwise
//      JavaScript inserts a semicolon after "return" and nothing renders.

import React, { Component } from 'react';

/**
 * Step 2: Props interface.
 * Counter takes no props yet. The empty interface is a placeholder
 * for props added later (e.g. initialValue?: number).
 */
interface CounterProps {}

/**
 * Step 3: State interface.
 * Describes the data the component stores in its state.
 */
interface CounterState {
  count: number; // the current counter value
}

/**
 * Step 4: Give the props and state types to Component as generics.
 * After this, this.props, this.state and this.setState are all type-checked.
 */
class Counter extends Component<CounterProps, CounterState> {
  // Step 5: Initial state, checked against CounterState.
  state: CounterState = {
    count: 0,
  };

  /**
   * Step 6: An arrow function keeps `this` bound to the component.
   * The return type is void because the method returns nothing.
   * The functional form of setState uses the most recent state,
   * which avoids bugs when several updates are batched together.
   */
  increment = (): void => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  /**
   * Step 7: render() returns JSX.
   * The "(" sits on the same line as "return" so the JSX
   * is actually returned.
   */
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
