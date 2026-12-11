import { useState } from 'react';
import { Button } from '../../../components/primitives';
import { Modal } from '../../../components/feedback';
import { Card } from '../../../components/primitives';
import { CodePreview } from '../../components';
import { Hero } from '../../components';
import { Breadcrumb } from '../../../components/navigation';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  LightBulbIcon,
} from '@heroicons/react/24/outline';

const Modals = () => {
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  return (
    <div className="page">
      <Breadcrumb />
      <Hero
        headline="Modal Components"
        description="Accessible portal dialogs with focus management, keyboard dismissal, and reduced-motion support."
        backgroundColor="brand-light"
        borderRadius="md"
        size="md"
        showIllustrations={false}
      />

      <CodePreview
        title="Basic Modal"
        preview={
          <>
            <Button onClick={() => setIsBasicModalOpen(true)}>Open Basic Modal</Button>
            <Modal
              isOpen={isBasicModalOpen}
              onClose={() => setIsBasicModalOpen(false)}
              aria-labelledby="basic-modal-title"
            >
              <div className="modal-content-center">
                <CheckCircleIcon className="success-icon" />
                <h2 id="basic-modal-title">Modal Title</h2>
                <p>Focus stays in this dialog until it closes.</p>
                <div className="modal-actions">
                  <Button variant="outline" size="sm" onClick={() => setIsBasicModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" onClick={() => setIsBasicModalOpen(false)}>
                    Close
                  </Button>
                </div>
              </div>
            </Modal>
          </>
        }
        code={`// BasicModalExample.jsx
import { useState } from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { Button } from './src/components/primitives';
import { Modal } from './src/components/feedback';

export default function BasicModalExample() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>

  <Modal
    isOpen={isModalOpen}
    onClose={() => setIsModalOpen(false)}
    aria-labelledby="basic-modal-title"
  >
        <div className="modal-content-center">
          <CheckCircleIcon className="success-icon" />
          <h2 id="basic-modal-title">Modal Title</h2>
          <p>Focus stays in this dialog until it closes.</p>
          <div className="modal-actions">
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={() => setIsModalOpen(false)}>Close</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// Notes:
// - Use the included .modal-content-center and .success-icon classes from the kit for styling.
// - Name the dialog with aria-label or aria-labelledby.
`}
      />

      <CodePreview
        title="Confirmation Modal"
        preview={
          <>
            <Button variant="outline" onClick={() => setIsConfirmModalOpen(true)}>
              Delete Item
            </Button>
            <Modal
              isOpen={isConfirmModalOpen}
              onClose={() => setIsConfirmModalOpen(false)}
              aria-labelledby="confirm-modal-title"
            >
              <div className="modal-content-center">
                <ExclamationTriangleIcon className="warning-icon" />
                <h2 id="confirm-modal-title">Confirm Deletion</h2>
                <p>Are you sure you want to delete this item? This action cannot be undone.</p>
                <div className="modal-actions">
                  <Button variant="outline" size="sm" onClick={() => setIsConfirmModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" variant="primary" onClick={() => setIsConfirmModalOpen(false)}>
                    Delete
                  </Button>
                </div>
              </div>
            </Modal>
          </>
        }
        code={`import { useState } from 'react';
import { Button } from './src/components/primitives';
import { Modal } from './src/components/feedback';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function ConfirmModalExample() {
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setIsConfirmModalOpen(true)}>Delete Item</Button>

      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        aria-labelledby="confirm-modal-title"
      >
        <div className="modal-content-center">
          <ExclamationTriangleIcon className="warning-icon" />
          <h2 id="confirm-modal-title">Confirm Deletion</h2>
          <p>Are you sure you want to delete this item? This action cannot be undone.</p>
          <div className="modal-actions">
            <Button variant="outline" size="sm" onClick={() => setIsConfirmModalOpen(false)}>Cancel</Button>
    <Button size="sm" variant="primary" onClick={() => setIsConfirmModalOpen(false)}>Delete</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
`}
      />

      <CodePreview
        title="Custom Styled Modal"
        preview={
          <>
            <Button onClick={() => setIsCustomModalOpen(true)}>Open Custom Modal</Button>
            <Modal
              isOpen={isCustomModalOpen}
              onClose={() => setIsCustomModalOpen(false)}
              aria-labelledby="custom-modal-title"
            >
              <div className="modal-content-center">
                <CheckCircleIcon className="success-icon" />
                <h2 id="custom-modal-title">Success!</h2>
                <p>
                  Your changes have been saved successfully. Close the dialog manually when ready.
                </p>
                <Button size="sm" onClick={() => setIsCustomModalOpen(false)}>
                  Got it!
                </Button>
              </div>
            </Modal>
          </>
        }
        code={`import { useState } from 'react';
import { Button } from './src/components/primitives';
import { Modal } from './src/components/feedback';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

export default function CustomModalExample() {
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsCustomModalOpen(true)}>Open Custom Modal</Button>

      <Modal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        aria-labelledby="custom-modal-title"
      >
        <div className="modal-content-center">
          <CheckCircleIcon className="success-icon" />
          <h2 id="custom-modal-title">Success!</h2>
          <p>Your changes have been saved successfully.</p>
          <Button size="sm" onClick={() => setIsCustomModalOpen(false)}>Got it!</Button>
        </div>
      </Modal>
    </>
  );
}
`}
      />

      <Card className="card--highlight">
        <h3>
          <LightBulbIcon
            style={{
              width: '1.25rem',
              height: '1.25rem',
              display: 'inline',
              marginRight: '0.5rem',
            }}
          />
          Implementation Note
        </h3>
        <p>
          The Modal component renders a portal dialog, traps and restores focus, locks body
          scrolling, and supports Escape and backdrop dismissal.
        </p>
      </Card>
    </div>
  );
};

export default Modals;
