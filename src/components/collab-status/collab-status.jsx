import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {connect} from 'react-redux';
import {FormattedMessage, injectIntl, intlShape} from 'react-intl';

import collabSession, {createRoomId, getRoomFromUrl} from '../../lib/collab/collab-session';
import {getIsShowingProject} from '../../reducers/project-state';
import {collabMessages} from '../../lib/collab/collab-messages';

import styles from './collab-status.css';

// Testi tradotti: vedi src/lib/collab/collab-messages.js
const messages = collabMessages;

const STATE_LABELS = {
    connecting: messages.connecting,
    reconnecting: messages.reconnecting,
    error: messages.error
};

/**
 * ScratchLive: indicatore della stanza di collaborazione nella barra menu.
 * - Con ?room=xxx nell'URL entra automaticamente nella stanza.
 * - Senza, mostra "Collabora" per crearne una con il progetto aperto.
 */
class CollabStatus extends React.Component {
    constructor (props) {
        super(props);
        this.state = {status: collabSession.status, copied: false};
        this.handleStart = this.handleStart.bind(this);
        this.handleCopy = this.handleCopy.bind(this);
    }
    componentDidMount () {
        this.unsubscribe = collabSession.onStatusChange(status => this.setState({status}));
        this.maybeAutoStart();
    }
    componentDidUpdate () {
        this.maybeAutoStart();
    }
    componentWillUnmount () {
        this.unsubscribe();
        clearTimeout(this.copiedTimer);
    }
    maybeAutoStart () {
        const room = getRoomFromUrl();
        if (room && this.props.isShowingProject && this.state.status.state === 'idle') {
            collabSession.start(this.props.vm, room);
        }
    }
    handleStart () {
        const room = createRoomId();
        const url = new URL(window.location.href);
        url.searchParams.set('room', room);
        window.history.replaceState(null, '', url.toString());
        collabSession.start(this.props.vm, room);
    }
    handleCopy () {
        const done = () => {
            this.setState({copied: true});
            clearTimeout(this.copiedTimer);
            this.copiedTimer = setTimeout(() => this.setState({copied: false}), 1500);
        };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(window.location.href).then(done);
        } else {
            // eslint-disable-next-line no-alert
            window.prompt(this.props.intl.formatMessage(messages.copyPrompt), window.location.href);
        }
    }
    render () {
        const {state, roomId, users, error} = this.state.status;
        const {intl} = this.props;
        if (state === 'idle') {
            return (
                <div className={styles.collabStatus}>
                    <button
                        className={styles.button}
                        disabled={!this.props.isShowingProject}
                        title={intl.formatMessage(messages.collaborateTooltip)}
                        onClick={this.handleStart}
                    >
                        <FormattedMessage {...messages.collaborate} />
                    </button>
                </div>
            );
        }
        return (
            <div
                className={styles.collabStatus}
                title={error || intl.formatMessage(messages.roomTooltip, {room: roomId, count: users})}
            >
                <span
                    className={classNames(styles.dot, {
                        [styles.dotOnline]: state === 'online',
                        [styles.dotConnecting]: state === 'connecting' || state === 'reconnecting',
                        [styles.dotError]: state === 'error'
                    })}
                />
                <span>
                    {state === 'online' ?
                        <FormattedMessage
                            {...messages.online}
                            values={{count: users}}
                        /> :
                        <FormattedMessage {...STATE_LABELS[state]} />}
                </span>
                {state !== 'error' && (
                    <button
                        className={styles.button}
                        onClick={this.handleCopy}
                    >
                        {this.state.copied ?
                            <FormattedMessage {...messages.copied} /> :
                            <FormattedMessage {...messages.copyLink} />}
                    </button>
                )}
            </div>
        );
    }
}

CollabStatus.propTypes = {
    intl: intlShape.isRequired,
    isShowingProject: PropTypes.bool,
    vm: PropTypes.shape({}).isRequired
};

const mapStateToProps = state => ({
    isShowingProject: getIsShowingProject(state.scratchGui.projectState.loadingState),
    vm: state.scratchGui.vm
});

export default injectIntl(connect(mapStateToProps)(CollabStatus));
