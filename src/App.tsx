import ClassComponent from "./components/ClassComponent.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";
import ArrowFunctionalComponentWithPropsType from "./components/ArrowFunctionalComponentWithPropsType.tsx";
import Card from "./components/Card.tsx";
import LayoutWithTitle from "@/components/LayoutWithTitle.tsx";
import UserList from "@/components/UserList.tsx";
import CounterWithoutState from "@/components/CounterWithoutState.tsx";
import FunctionalComponentWithState from "@/components/FunctionalComponentWithState.tsx";
import ClassComponentWithState from "@/components/ClassComponentWithState.tsx";
import Counter from "@/components/Counter.tsx";
import CounterWithMoreStates from "@/components/CounterWithMoreStates.tsx";
import CounterAdvanced from "@/components/CounterAdvanced.tsx";
import NameChanger from "@/components/NameChanger.tsx";
import StateWithArray from "@/components/StateWithArray.tsx";
import CounterAdvancedWithCustomHook from "@/components/CounterAdvancedWithCustomHook.tsx";
import NameChangerWithEffect from "@/components/NameChangerWithEffect.tsx";
import Timer from "@/components/Timer.tsx";
import CountDown from "@/components/CountDown.tsx";
import OnlineStatus from "@/components/OnlineStatus.tsx";
import AutoRedirect from "@/components/AutoRedirect.tsx";
import WindowsSize from "@/components/WindowsSize.tsx";
import FocusInput from "@/components/FocusInput.tsx";
import CounterWithRef from "@/components/CounterWithRef.tsx";
import StopWatch from "@/components/StopWatch.tsx";
import ChatBot from "@/components/ChatBot.tsx";
import LoginForm from "@/components/LoginForm.tsx";
import PreviousValue from "@/components/PreviousValue.tsx";
import {Route, Routes} from "react-router";
import HomePage from "@/pages/HomePage.tsx";
import UserPage from "@/pages/UserPage.tsx";
import NotFoundPage from "@/pages/NotFoundPage.tsx";
import RouterLayout from "@/components/RouterLayout.tsx";
import SearchPage from "@/pages/SearchPage.tsx";
import ControlledInput from "../ControlledInput.tsx";
import UncontrolledInput from "@/components/UncontrolledInput.tsx";
import MultifieldForm from "@/components/MultifieldForm.tsx";
import MultifieldFormWithValidation from "@/components/MultifieldFormWithValidation.tsx";
import MultifieldFormWithZod from "@/components/MultifieldFormWithZod.tsx";
import MultifieldFormWithReactHook from "@/components/MultifieldFormWithReactHook.tsx";
// import Layout from "@/components/Layout.tsx";

function App() {

    return (
        <>
            {/*<Layout>*/}
            {/*<LayoutWithTitle pageTitle="Home Page">*/}
            {/*<ClassComponent />*/}
            {/*<FunctionalComponent />*/}
            {/*<ArrowFunctionalComponent />*/}
            {/*<ArrowFunctionalComponentWithProps title="I am an Arrow Functional Component with Props"/>*/}
            {/*<ArrowFunctionalComponentWithPropsType*/}
            {/*  title="I am an Arrow Functional Component with Props"*/}
            {/*  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet at commodi deserunt,*/}
            {/*earum enim sit voluptatem! Ab accusantium alias aliquam aliquid architecto consectetur debitis*/}
            {/*dolore dolorem dolores dolorum enim fugiat fugit illo ipsam, laborum molestiae natus necessitatibus*/}
            {/*nulla odio officia officiis placeat quae quas suscipit tempora temporibus vitae voluptates!*/}
            {/*Amet beatae culpa cupiditate dicta doloremque earum excepturi harum impedit incidunt ipsam iste*/}
            {/*itaque, laudantium libero modi mollitia nihil, nulla placeat quasi ratione recusandae rem sapiente,*/}
            {/*ut veritatis! Aliquam at atque distinctio eum eveniet hic, ipsa minima necessitatibus nulla odio*/}
            {/*pariatur quam quia quos sed temporibus ut vel? Nesciunt omnis, voluptate."*/}
            {/*/>*/}
            {/*<Card*/}
            {/*  title="I am an Arrow Functional Component with Props"*/}
            {/*  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet at commodi deserunt,*/}
            {/*earum enim sit voluptatem! Ab accusantium alias aliquam aliquid architecto consectetur debitis*/}
            {/*dolore dolorem dolores dolorum enim fugiat fugit illo ipsam, laborum molestiae natus necessitatibus*/}
            {/*nulla odio officia officiis placeat quae quas suscipit tempora temporibus vitae voluptates!"*/}
            {/*>*/}
            {/*  <p>This is a Component Composition</p>*/}
            {/*</Card>*/}
            {/*<UserList/>*/}

            {/*<Card title="">*/}
            {/*<CounterWithoutState/>*/}
            {/*<FunctionalComponentWithState/>*/}
            {/*<ClassComponentWithState/>*/}
            {/*<Counter/>*/}
            {/*<CounterWithMoreStates/>*/}
            {/*<CounterAdvanced/>*/}
            {/*<NameChanger/>*/}
            {/*<StateWithArray/>*/}
            {/*<CounterAdvancedWithCustomHook/>*/}
            {/*<NameChangerWithEffect/>*/}
            {/*<Timer/>*/}
            {/*<CountDown/>*/}
            {/*<OnlineStatus/>*/}
            {/*<AutoRedirect/>*/}
            {/*</Card>*/}

            {/*<WindowsSize/>*/}

            {/*<FocusInput/>*/}
            {/*<CounterWithRef/>*/}
            {/*<StopWatch/>*/}
            {/*<ChatBot/>*/}
            {/*<LoginForm/>*/}
            {/*<PreviousValue/>*/}

            {/*</LayoutWithTitle>*/}
            {/*</Layout>*/}

            <Routes>

                <Route element={<RouterLayout/>}>


                    {/*http://localhost:5173/*/}
                    <Route path="/" element={<HomePage/>} />
                    {/*http://localhost:5173/timer*/}
                    {/*<Route path="timer" element={<Timer/>} />*/}
                    {/*http://localhost:5173/name-changer*/}
                    {/*<Route path="name-changer" element={<NameChanger/>} />*/}

                    <Route path="examples">
                        {/* http://localhost:5173/examples/ */}
                        {/*<Route path="" element={<Timer/>} />*/}
                        {/* http://localhost:5173/examples/timer */}
                        {/*<Route path="timer" element={<Timer/>} />*/}
                        {/* http://localhost:5173/examples/timer
          http://localhost:5173/examples */}
                        <Route path="timer?" element={<Timer/>} />
                        {/* http://localhost:5173/examples/name-changer */}
                        <Route path="name-changer" element={<NameChanger/>} />
                        {/* http://localhost:5173/examples/controlled-input */}
                        <Route path="controlled-input" element={<ControlledInput/>} />
                        {/* http://localhost:5173/examples/uncontrolled-input */}
                        <Route path="uncontrolled-input" element={<UncontrolledInput/>} />

                        {/*http://localhost:5173/examples/multifield-form*/}
                        <Route path="multifield-form" element={<MultifieldForm/>} />
                        <Route path="multifield-form-validation" element={<MultifieldFormWithValidation/>} />
                        <Route path="multifield-form-zod" element={<MultifieldFormWithZod/>} />
                        <Route path="multifield-form-rhf" element={<MultifieldFormWithReactHook/>} />
                    </Route>

                    {/* http://localhost:5173/users/15 */}
                    {/*<Route path="users/:userId" element={<UserPage/>} />*/}
                    <Route path="users">
                        <Route path=":userId" element={<UserPage/>} />
                    </Route>

                    {/*<Route path="files/*" element={<File/>}/>*/}
                    {/*const params = useParms()*/}
                    {/*const filePath = params["*"];*/}

                    {/*http://localhost:5173/search?query=coding+factory&page=10*/}
                    <Route path="search" element={<SearchPage/>} />


                </Route>
                <Route path="*" element={<NotFoundPage/>} />
            </Routes>

        </>
    )
}

export default App