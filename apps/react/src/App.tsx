import "./App.css";
import {
  Text,
  UIProvider,
  Button,
  toast,
  Modal,
  Pagination,
  Chart,
  Dialog,
  Tabs,
  Dropdown,
  type MenuItemType,
  Icon,
  Menu,
  Card,
  SubmitterButton,
  LoginForm,
  Flow,
} from "@vdailyapp/ui";

import "@vdailyapp/ui/styles.css";

const sampleMenuItems: MenuItemType[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Icon name="Home" size={18} />,
    href: "#dashboard",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Icon name="Settings" size={18} />,
    children: [
      {
        id: "profile",
        label: "Profile",
        icon: <Icon name="User" size={18} />,
        href: "#profile",
      },
      {
        id: "account",
        label: "Account",
        icon: <Icon name="IoMdAddCircleOutline:io" size={18} />,
        href: "#account",
        disabled: true,
      },
      {
        id: "preferences",
        label: "Preferences",
        icon: <Icon name="Settings" size={18} />,
        children: [
          { id: "theme", label: "Theme", href: "#theme" },
          { id: "language", label: "Language", href: "#language" },
        ],
      },
    ],
  },
  {
    id: "logout",
    label: "Logout",
    icon: <Icon name="LogOut" size={18} />,
    action: (id) => console.log(`Logout action from item: ${id}`),
  },
  {
    id: "help",
    label: "Help Center",
    icon: <Icon name="HelpCircle" size={18} />,
    href: "#help",
    disabled: true,
  },
];

function App() {
  return (
    <>
      <UIProvider>
        <div className="w-screen">
          <Text
            style={{
              fontFamily: "MyFont",
              fontSize: "10rem",
            }}
          >
            Hello
          </Text>
          <p>Hello</p>

          <div
            onClick={() => {
              console.log("Hello ddc");
              toast("Wow so easy!");
            }}
          >
            Hello ddc
          </div>

          <Modal>
            <Text>Hello</Text>
          </Modal>

          <Pagination></Pagination>

          <Chart type="line" data={[1, 12, 345]} xDataKey="" />

          <Dialog>Hello</Dialog>

          <Tabs
            tabs={[
              {
                name: "tab1",
                title: "Tab 1",
                render: () => <Text>Content of Tab 1</Text>,
              },
              {
                name: "tab2",
                title: "Tab 2",
                render: () => <Text>Content of Tab 2</Text>,
              },
            ]}
          ></Tabs>
          <Dropdown
            renderLabel={() => {
              return <div>Dropdown Label</div>;
            }}
            renderContent={() => {
              return (
                <div
                  className="p-4 w-28 h-18 bg-red-200"
                  style={{
                    width: 500,
                    height: 500,
                    color: "red",
                  }}
                >
                  <Text>Dropdown Content</Text>
                  <Button
                    onClick={() => {
                      toast("Button inside dropdown clicked!");
                    }}
                  >
                    Click Me
                  </Button>
                </div>
              );
            }}
          />

          <Menu items={sampleMenuItems} />

          <Card>
            <Text>Hello</Text>

            <Button>Ok</Button>

            <SubmitterButton></SubmitterButton>
          </Card>

          <LoginForm />

          <div style={{ width: "100%", height: "1000px" }}>
            <div>
            dsdfsv
            </div>
            <Flow />
          </div>
        </div>
      </UIProvider>
    </>
  );
}

export default App;
