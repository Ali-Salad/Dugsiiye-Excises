export const initialState = {
  step: 1,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const TOTAL_STEPS = 4;

const formReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };

    case "NEXT_STEP":
      return { ...state, step: Math.min(TOTAL_STEPS, state.step + 1) };

    case "PREV_STEP":
      return { ...state, step: Math.max(1, state.step - 1) };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
};

export default formReducer;